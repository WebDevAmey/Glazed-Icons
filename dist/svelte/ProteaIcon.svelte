<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/protea.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
