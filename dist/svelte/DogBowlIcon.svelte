<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/dog-bowl.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
