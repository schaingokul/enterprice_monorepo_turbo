# Builder test skills

## Add a mapping regression test

1. Identify the shared option input and the React Navigation output contract.
2. Cover defaults, explicitly configured values, and precedence when both base and override values are supplied.
3. Assert only the behavior relevant to the contract with `toMatchObject` where unrelated library defaults may vary.
4. Keep test data minimal and representative; avoid importing app screens or starting a navigator unless rendering behavior itself is under test.

## Review a test change

- The test fails for the original bug and passes for the intended behavior.
- The test does not assert incidental object shape beyond the contract.
- Test descriptions explain the behavior, not the implementation line-by-line.
- Update the parent builder documentation if the tested contract or ownership changed.
