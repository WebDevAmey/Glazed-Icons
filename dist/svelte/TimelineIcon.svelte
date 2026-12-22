<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/timeline.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
