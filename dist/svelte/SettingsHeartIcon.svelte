<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/settings-heart.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
