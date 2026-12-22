<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ball-american-football.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
