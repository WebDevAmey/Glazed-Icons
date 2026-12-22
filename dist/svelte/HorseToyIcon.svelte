<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/horse-toy.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
