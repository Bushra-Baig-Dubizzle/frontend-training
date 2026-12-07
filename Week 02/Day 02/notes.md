*Initial render* 

When your app starts, you need to trigger the initial render. Frameworks and sandboxes sometimes hide this code, but it’s done by calling createRoot with the target DOM node, and then calling its render method with your component:

```
import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root'))
root.render(<Image />);
```

<!-- =========================== -->
After rendering is done and React updated the DOM, the browser will repaint the screen. Although this process is known as “browser rendering” AKA Painting


<!-- =========================== -->

<!-- =========================== -->
