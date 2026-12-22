<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/automation.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
