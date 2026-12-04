# Tab logic test skills

## Cover a tab behavior change

1. Test the exported helper directly with the smallest valid navigation tree.
2. Include relevant node types: screens, nested navigators, or screen sub-tabs.
3. For visibility, assert both explicit values and default behavior.
4. For press handling, assert the return value and the navigation/state callbacks that should run; also assert callbacks that must not run when the outcome matters.
5. Keep expected objects focused on the public helper result rather than private implementation steps.

## Before finishing

- Ensure the case documents the intended behavior in its test name.
- Check that fixtures satisfy the navigation model's discriminated unions.
- Update `../README.md` if the helper's behavior or assumptions changed.
