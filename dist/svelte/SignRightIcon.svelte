<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sign-right.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
