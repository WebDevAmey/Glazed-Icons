<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/train.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
