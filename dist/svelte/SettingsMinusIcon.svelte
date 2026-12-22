<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/settings-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
