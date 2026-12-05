import { Braces, Check, Code2, Layers, MousePointer2 } from "lucide-react";
import styles from "./FrontendArt.module.css";

const Chrome = () => <div className={styles.chrome}><i/><i/><i/></div>;

export function ResponsiveArt() {
  return <div className={styles.scene} aria-hidden="true">
    <div className={styles.browser}>
      <Chrome/>
      <div className={styles.canvas}>
        <div className={styles.navline}/>
        <div className={styles.poster}><span/><i/><b/></div>
        <div className={styles.tiles}><i/><i/><i/></div>
      </div>
    </div>
    <div className={styles.editor}>
      <Code2 size={22}/>
      <div className={styles.lines}><i/><i/><i/></div>
    </div>
  </div>;
}

export function ComponentArt() {
  return <div className={styles.scene} aria-hidden="true">
    <div className={styles.blueprint}><Layers/><div/><div/></div>
    <div className={styles.component}>
      <Chrome/>
      <div className={styles.componentBody}>
        <div className={styles.symbol}><Braces/></div>
        <div className={styles.rules}><i/><i/></div>
        <div className={styles.sampleButton}><Check size={18}/></div>
      </div>
    </div>
    <div className={styles.palette}><i/><i/><i/><i/></div>
    <MousePointer2 className={styles.pointer}/>
  </div>;
}
