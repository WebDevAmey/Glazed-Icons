<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/letter-spacing.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
