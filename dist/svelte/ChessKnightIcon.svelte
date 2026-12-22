<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chess-knight.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
