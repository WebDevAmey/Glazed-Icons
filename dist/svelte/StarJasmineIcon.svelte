<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/star-jasmine.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
