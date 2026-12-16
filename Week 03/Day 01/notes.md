The UI re-renders based on the new state

<!-- =========================== -->

Term Simple meaning

---

Store Where all shared state lives
Action What happened?
Reducer How should state change?
Dispatch Trigger an action
Selector Get data from the store

<!-- =========================== -->

_Redux uses a "one-way data flow" app structure_
State describes the condition of the app at a point in time, and UI renders based on that state
When something happens in the app:

- The UI dispatches an action
- The store runs the reducers, and the state is updated based on what occurred
- The store notifies the UI that the state has changed
- The UI re-renders based on the new state

<!-- =========================== -->

extraReducers coming from from the thunk

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->
