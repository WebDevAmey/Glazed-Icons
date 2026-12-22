<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hibiscus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
