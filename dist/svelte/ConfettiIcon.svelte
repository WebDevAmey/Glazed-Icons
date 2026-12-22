<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/confetti.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
