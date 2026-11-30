
export class NavigationUpdateLock {
  private static readonly sharedLocks =
    new WeakMap<object, NavigationUpdateLock>();

  private tail: Promise<void> = Promise.resolve();
  private active = false;
  private waitingCount = 0;

  /**
   * Returns the shared lock associated with an owner.
   */
  static forOwner(owner: object): NavigationUpdateLock {
    let lock = this.sharedLocks.get(owner);

    if (!lock) {
      lock = new NavigationUpdateLock();
      this.sharedLocks.set(owner, lock);
    }

    return lock;
  }

  async runExclusive<T>(
    operation: () => Promise<T> | T,
  ): Promise<T> {
    let release!: () => void;

    const previous = this.tail;

    this.tail = new Promise<void>((resolve) => {
      release = resolve;
    });

    this.waitingCount += 1;

    await previous;

    this.waitingCount -= 1;
    this.active = true;

    try {
      return await operation();
    } finally {
      this.active = false;
      release();
    }
  }

  isLocked(): boolean {
    return this.active;
  }

  getWaitingCount(): number {
    return this.waitingCount;
  }
}
