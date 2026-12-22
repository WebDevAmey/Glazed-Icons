<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/solar-electricity.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
