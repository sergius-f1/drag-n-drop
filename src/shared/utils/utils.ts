export const isIntersection = (a?: DOMRect, b?: DOMRect) => {
  if (!a || !b) {
    return false;
  }

  return (
    a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
  );
};
