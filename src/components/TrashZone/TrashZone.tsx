import { forwardRef } from "react";
import styles from "./TrashZone.module.css";

const TrashZone = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div ref={ref} className={styles.trashZone}>
      Trash
    </div>
  );
});

TrashZone.displayName = "TrashZone";

export default TrashZone;
