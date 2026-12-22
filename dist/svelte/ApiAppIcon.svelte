<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/api-app.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
