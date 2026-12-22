<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pig-money.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
