<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/disabled.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
