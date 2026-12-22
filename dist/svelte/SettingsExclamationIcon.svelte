<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/settings-exclamation.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
