<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/eye-heart.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
