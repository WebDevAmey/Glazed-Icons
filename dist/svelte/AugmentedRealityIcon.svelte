<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/augmented-reality.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
