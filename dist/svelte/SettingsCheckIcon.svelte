<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/settings-check.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
