<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/escalator.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
