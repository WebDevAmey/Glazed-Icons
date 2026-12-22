<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/progress.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
