
import type {
  NavigationNode,
  NavigationTree,
  Navigator,
} from '../models';

/**
 * Individual configuration validation issue.
 */
export interface NavigationTreeValidationIssue {
  readonly code: string;
  readonly message: string;
  readonly path: readonly string[];
}

/**
 * Validation result.
 */
export interface NavigationTreeValidationResult {
  readonly valid: boolean;
  readonly issues: readonly NavigationTreeValidationIssue[];
}

/**
 * Validator configuration.
 */
export interface NavigationTreeValidatorOptions {
  /**
   * Maximum supported navigator nesting depth.
   */
  readonly maxDepth?: number;
}

/**
 * Validates navigation tree structure before registration
 * or configuration updates.
 */
export class NavigationTreeValidator {
  private readonly maxDepth: number;

  constructor(options: NavigationTreeValidatorOptions = {}) {
    this.maxDepth = options.maxDepth ?? 30;

    if (
      !Number.isInteger(this.maxDepth) ||
      this.maxDepth < 1
    ) {
      throw new Error(
        '[NavigationTreeValidator] maxDepth must be a positive integer.',
      );
    }
  }

  /**
   * Validate a navigation tree without modifying it.
   */
  validate(tree: NavigationTree): NavigationTreeValidationResult {
    const issues: NavigationTreeValidationIssue[] = [];

    const navigatorNames = new Set<string>();
    const routeNames = new Set<string>();

    // Tracks only the current recursion path.
    // This detects circular references without rejecting
    // ordinary repeated object references prematurely.
    const activeNavigators = new WeakSet<object>();

    if (!tree || typeof tree !== 'object') {
      this.addIssue(
        issues,
        'INVALID_TREE',
        'Navigation tree must be an object.',
        [],
      );

      return this.createResult(issues);
    }

    if (!tree.root || typeof tree.root !== 'object') {
      this.addIssue(
        issues,
        'ROOT_MISSING',
        'Navigation tree root navigator is missing.',
        [],
      );

      return this.createResult(issues);
    }

    if (tree.root.type !== 'stack') {
      this.addIssue(
        issues,
        'ROOT_NAVIGATOR_MUST_BE_STACK',
        'The root navigator must be a stack because RootBuilder only renders a stack root.',
        [tree.root.name ?? 'root'],
      );
    }

    this.validateNavigator(
      tree.root,
      [],
      1,
      navigatorNames,
      routeNames,
      activeNavigators,
      issues,
    );

    return this.createResult(issues);
  }

  /**
   * Validate and throw if the navigation tree is invalid.
   */
  assertValid(tree: NavigationTree): void {
    const result = this.validate(tree);

    if (result.valid) {
      return;
    }

    const messages = result.issues.map(issue => {
      const location = issue.path.length
        ? issue.path.join(' / ')
        : 'NavigationTree';

      return `${issue.code}: ${issue.message} (${location})`;
    });

    throw new Error(
      `[NavigationTreeValidator] Invalid navigation configuration:\n${messages.join('\n')}`,
    );
  }

  /**
   * Recursively validate a navigator and its children.
   */
  private validateNavigator(
    navigator: Navigator,
    parentPath: readonly string[],
    depth: number,
    navigatorNames: Set<string>,
    routeNames: Set<string>,
    activeNavigators: WeakSet<object>,
    issues: NavigationTreeValidationIssue[],
  ): void {
    if (!navigator || typeof navigator !== 'object') {
      this.addIssue(
        issues,
        'INVALID_NAVIGATOR',
        'Navigator must be an object.',
        parentPath,
      );

      return;
    }

    if (activeNavigators.has(navigator)) {
      this.addIssue(
        issues,
        'CIRCULAR_NAVIGATOR',
        'Circular navigator reference detected.',
        parentPath,
      );

      return;
    }

    if (depth > this.maxDepth) {
      this.addIssue(
        issues,
        'MAX_DEPTH_EXCEEDED',
        `Navigator nesting exceeds the maximum depth of ${this.maxDepth}.`,
        parentPath,
      );

      return;
    }

    const navigatorName = navigator.name;

    if (
      typeof navigatorName !== 'string' ||
      !navigatorName.trim() ||
      navigatorName !== navigatorName.trim()
    ) {
      this.addIssue(
        issues,
        'INVALID_NAVIGATOR_NAME',
        'Navigator name must be a non-empty trimmed string.',
        parentPath,
      );

      return;
    }

    const navigatorPath = [...parentPath, navigatorName];

    if (navigatorNames.has(navigatorName)) {
      this.addIssue(
        issues,
        'DUPLICATE_NAVIGATOR_NAME',
        `Duplicate navigator name: ${navigatorName}.`,
        navigatorPath,
      );

      return;
    }

    navigatorNames.add(navigatorName);

    const supportedTypes = [
      'stack',
      'tab',
      'drawer',
      'modal',
    ];

    if (!supportedTypes.includes(navigator.type)) {
      this.addIssue(
        issues,
        'UNSUPPORTED_NAVIGATOR_TYPE',
        `Unsupported navigator type: ${String(navigator.type)}.`,
        navigatorPath,
      );
    }

    if (!Array.isArray(navigator.children)) {
      this.addIssue(
        issues,
        'INVALID_NAVIGATOR_CHILDREN',
        'Navigator children must be an array.',
        navigatorPath,
      );

      return;
    }

    activeNavigators.add(navigator);

    // Route names must be unique within the same navigator.
    const siblingRouteNames = new Set<string>();

    for (const child of navigator.children as readonly unknown[]) {
      if (!child || typeof child !== 'object') {
        this.addIssue(
          issues,
          'INVALID_NAVIGATION_NODE',
          'Navigation child must be an object.',
          navigatorPath,
        );

        continue;
      }

      const node = child as NavigationNode;

      if (node.type === 'screen') {
        this.validateScreen(
          node,
          navigatorPath,
          siblingRouteNames,
          routeNames,
          issues,
        );

        continue;
      }

      if (node.type === 'navigator') {
        const nestedNavigator = node.navigator;

        if (
          !nestedNavigator ||
          typeof nestedNavigator !== 'object'
        ) {
          this.addIssue(
            issues,
            'INVALID_NESTED_NAVIGATOR',
            'Nested navigator configuration is missing.',
            navigatorPath,
          );

          continue;
        }

        if (
          typeof nestedNavigator.name === 'string' &&
          nestedNavigator.name.trim()
        ) {
          this.validateSiblingRouteName(
            nestedNavigator.name,
            siblingRouteNames,
            [...navigatorPath, nestedNavigator.name],
            issues,
          );
        }

        if (nestedNavigator?.name?.trim()) {
          this.validateGlobalRouteName(
            nestedNavigator.name,
            [...navigatorPath, nestedNavigator.name],
            routeNames,
            issues,
          );
        }

        this.validateNavigator(
          nestedNavigator,
          navigatorPath,
          depth + 1,
          navigatorNames,
          routeNames,
          activeNavigators,
          issues,
        );

        continue;
      }

      this.addIssue(
        issues,
        'UNSUPPORTED_NODE_TYPE',
        `Unsupported navigation node type: ${String(node)}.`,
        navigatorPath,
      );
    }

    activeNavigators.delete(navigator);
  }

  /**
   * Validate a screen node.
   */
  private validateScreen(
    screen: Extract<NavigationNode, { type: 'screen' }>,
    navigatorPath: readonly string[],
    siblingRouteNames: Set<string>,
    routeNames: Set<string>,
    issues: NavigationTreeValidationIssue[],
  ): void {
    const screenName = screen.name;

    if (
      typeof screenName !== 'string' ||
      !screenName.trim() ||
      screenName !== screenName.trim()
    ) {
      this.addIssue(
        issues,
        'INVALID_SCREEN_NAME',
        'Screen name must be a non-empty trimmed string.',
        navigatorPath,
      );

      return;
    }

    const screenPath = [...navigatorPath, screenName];

    this.validateSiblingRouteName(
      screenName,
      siblingRouteNames,
      screenPath,
      issues,
    );

    this.validateGlobalRouteName(
      screenName,
      screenPath,
      routeNames,
      issues,
    );

    if (!screen.component) {
      this.addIssue(
        issues,
        'SCREEN_COMPONENT_MISSING',
        `Screen component is missing: ${screenName}.`,
        screenPath,
      );
    }

    for (const subTab of screen.subTabs ?? []) {
      this.validateScreen(
        subTab,
        navigatorPath,
        siblingRouteNames,
        routeNames,
        issues,
      );
    }
  }

  /**
   * The engine and screen registry resolve routes by name, so
   * route names must be unambiguous across the complete tree.
   */
  private validateGlobalRouteName(
    name: string,
    path: readonly string[],
    routeNames: Set<string>,
    issues: NavigationTreeValidationIssue[],
  ): void {
    if (routeNames.has(name)) {
      this.addIssue(
        issues,
        'AMBIGUOUS_ROUTE_NAME',
        `Route name must be unique across the navigation tree: ${name}.`,
        path,
      );
      return;
    }

    routeNames.add(name);
  }

  /**
   * Validate route-name uniqueness within one navigator.
   */
  private validateSiblingRouteName(
    name: string,
    siblingRouteNames: Set<string>,
    path: readonly string[],
    issues: NavigationTreeValidationIssue[],
  ): void {
    if (siblingRouteNames.has(name)) {
      this.addIssue(
        issues,
        'DUPLICATE_ROUTE_NAME',
        `Duplicate route name within the same navigator: ${name}.`,
        path,
      );

      return;
    }

    siblingRouteNames.add(name);
  }

  private addIssue(
    issues: NavigationTreeValidationIssue[],
    code: string,
    message: string,
    path: readonly string[],
  ): void {
    issues.push({
      code,
      message,
      path,
    });
  }

  private createResult(
    issues: NavigationTreeValidationIssue[],
  ): NavigationTreeValidationResult {
    return {
      valid: issues.length === 0,
      issues: Object.freeze([...issues]),
    };
  }
}
