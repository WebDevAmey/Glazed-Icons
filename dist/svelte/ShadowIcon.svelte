<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shadow.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
