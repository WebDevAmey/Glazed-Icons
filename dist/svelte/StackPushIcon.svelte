<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/stack-push.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
