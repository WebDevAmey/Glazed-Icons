<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lambda.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
