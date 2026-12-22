<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/progress-down.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
