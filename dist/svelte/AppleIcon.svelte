<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/apple.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
