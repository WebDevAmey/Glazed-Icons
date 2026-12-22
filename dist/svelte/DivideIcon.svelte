<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/divide.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
