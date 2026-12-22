<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/math-symbols.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
