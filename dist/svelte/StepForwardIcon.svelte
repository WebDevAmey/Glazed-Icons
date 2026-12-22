<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/step-forward.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
