<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/code-dots.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
