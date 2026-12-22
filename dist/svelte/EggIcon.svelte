<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/egg.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
