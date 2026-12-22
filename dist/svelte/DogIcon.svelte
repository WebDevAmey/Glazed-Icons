<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/dog.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
