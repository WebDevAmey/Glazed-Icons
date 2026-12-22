<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/razor-electric.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
