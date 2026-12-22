<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sun-electricity.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
