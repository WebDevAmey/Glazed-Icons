<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/trolley.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
