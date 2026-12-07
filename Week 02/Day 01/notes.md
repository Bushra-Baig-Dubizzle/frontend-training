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
_Initial render_

When your app starts, you need to trigger the initial render. Frameworks and sandboxes sometimes hide this code, but it’s done by calling createRoot with the target DOM node, and then calling its render method with your component:

```
import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root'))
root.render(<Image />);
```

<!-- =========================== -->

After rendering is done and React updated the DOM, the browser will repaint the screen. Although this process is known as “browser rendering” AKA Painting

<!-- =========================== -->

Side Effects: (un)intended consequences
React’s rendering process must always be pure. Components should only return their JSX, and not change any objects or variables that existed before rendering—that would make them impure!

<!-- =========================== -->

Local mutation:

This is totally fine for us

```
function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}

export default function TeaGathering() {
  const cups = [];
  for (let i = 1; i <= 12; i++) {
    cups.push(<Cup key={i} guest={i} />);
  }
  return cups;
}
```

If the cups variable or the [] array were created outside the TeaGathering function, this would be a huge problem! You would be changing a preexisting object by pushing items into that array.

However, it’s fine because you’ve created them during the same render, inside TeaGathering. No code outside of TeaGathering will ever know that this happened. This is called “local mutation”—it’s like your component’s little secret.

<!-- =========================== -->

Remember: React prefers pure components because they give predictable results, making rendering, performance and re-rendering safer.

<!-- =========================== -->

Notice how the moment you stop rendering the second counter, its state disappears completely. That’s because when React removes a component, it destroys its state.

KABOOM

<!-- =========================== -->

React keeps the Counter's state because it stays in the same position in the UI, even when its props or styling change.

FYI ====>>>if you want to preserve the state between re-renders, the structure of your tree needs to “match up” from one render to another. If the structure is different, the state gets destroyed because React destroys state when it removes a component from the tre

```
//State hcnages for this

{isFancy ? (
  <div>
    <Counter isFancy={true} />
  </div>
) : (
  <section>
    <Counter isFancy={false} />
  </section>
)}
```

and for this it will never change, the state will be retained

```
if (isFancy) {
  return (
    <div>
      <Counter isFancy={true} />
    </div>
  );
}

return (
  <div>
    <Counter isFancy={false} />
  </div>
);
```

<!-- =========================== -->

React identifies components using:

1. Their position in the UI.
2. Their component type.
3. Their key (if provided).
<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->
