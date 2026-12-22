<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/stack-front.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
