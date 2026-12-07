FOr creating the react file. gonna add this and for notmeudles I am adding gitignore

npm create vite@latest lesson-1-react -- --template react

<!-- =========================== -->

Pure Functions vs Pure Component Fucntions

<!-- =========================== -->

Using 'rafce' to include add default component

<!-- =========================== -->

In development, React Strict Mode calls components an extra time to help detect problems.
So in the assigment for our 5 cards we saw 10 logs.
![alt text](image.png)

You might be tempted to use an item’s index in the array as its key. In fact, that’s what React will use if you don’t specify a key at all. But the order in which you render items will change over time if an item is inserted, deleted, or if the array gets reordered. Index as a key often leads to subtle and confusing bugs.

Similarly, do not generate keys on the fly, e.g. with key={Math.random()}. This will cause keys to never match up between renders, leading to all your components and DOM being recreated every time. Not only is this slow, but it will also lose any user input inside the list items. Instead, use a stable ID based on the data.

<!-- =========================== -->
