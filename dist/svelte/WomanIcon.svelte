<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/woman.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
