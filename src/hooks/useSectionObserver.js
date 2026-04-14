import { useEffect } from 'react';

export function useSectionObserver({ root, sectionRefs, onSectionChange }) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          onSectionChange(visible[0].target.id);
        }
      },
      {
        root: root.current,
        threshold: [0.3, 0.55, 0.8],
      }
    );

    const nodes = Object.values(sectionRefs.current).filter(Boolean);
    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, [onSectionChange, root, sectionRefs]);
}
