// Add "glaze-icons/vite-client" to compilerOptions.types to type ?glaze imports.
declare module '*?glaze' { const svg: string; export default svg; }
declare module '*&glaze' { const svg: string; export default svg; }
declare module '*&react' {
  import type { ForwardRefExoticComponent, HTMLAttributes, RefAttributes } from 'react';
  const Icon: ForwardRefExoticComponent<HTMLAttributes<HTMLSpanElement> & { size?: number; title?: string } & RefAttributes<HTMLSpanElement>>;
  export const svg: string;
  export default Icon;
}
