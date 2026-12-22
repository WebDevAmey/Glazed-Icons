<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/escalator-up.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
