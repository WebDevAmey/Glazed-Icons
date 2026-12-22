<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/code-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
