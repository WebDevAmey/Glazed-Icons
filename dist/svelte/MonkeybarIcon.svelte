<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/monkeybar.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
