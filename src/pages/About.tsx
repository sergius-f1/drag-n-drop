function About() {
  return (
    <article style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1.5rem", lineHeight: 1.7 }}>
      <h1>What I Built</h1>

      <p>
        This project is a <strong>Data Art Board</strong> — an interactive web application where
        users can create and manage digital sticky notes on a virtual board. You can right-click
        anywhere on the board to add a new sticker, then drag it around, resize it, edit its text,
        or drop it into the trash zone at the bottom to delete it. All stickers are saved
        automatically in the browser&apos;s localStorage, so they remain after a page refresh.
      </p>

      <p>
        The tech stack is modern: <strong>React 19</strong> with <strong>TypeScript</strong>, built
        with <strong>Vite</strong> as the bundler, and <strong>React Router</strong> for navigation
        between the Home (board) page and this About page.
      </p>

      <h2>Architecture</h2>

      <p>
        The application follows the <strong>Feature-Sliced Design (FSD)</strong> architectural
        pattern. This means the code is organized into layers by responsibility:{" "}
        <code>app</code> (routing and initialization), <code>pages</code> (route-level components),{" "}
        <code>widgets</code> (complex feature modules), <code>entities</code> (domain data models),
        and <code>shared</code> (reusable utilities and UI components).
      </p>

      <p>
        The main feature lives in <code>widgets/StickerBoard</code>, which contains the board
        logic, a custom hook <code>useStickers</code> for all state management and CRUD operations,
        and sub-components for the workspace and trash zone. The <code>entities/sticker</code> layer
        defines the data structure (<code>StickerEntity</code>) and handles persistence to
        localStorage through a dedicated storage module.
      </p>

      <p>
        The shared layer provides generic, reusable pieces — a <code>ContextMenu</code> component,
        a <code>Sticker</code> UI component, a typed localStorage wrapper, and an{" "}
        <code>isIntersection</code> utility for detecting when a dragged sticker overlaps the trash
        zone. The overall data flow is straightforward: pointer events go up to{" "}
        <code>StickerBoard</code>, are processed by <code>useStickers</code>, and the updated state
        flows back down to the rendering components.
      </p>
    </article>
  );
}

export default About;
