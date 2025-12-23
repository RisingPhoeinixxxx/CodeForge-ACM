def hanoi_iterative(n):
   src, aux, dest = 'A', 'B', 'C'
   if n % 2 == 0:
       dest, aux = aux, dest
   rods = {src: list(range(n, 0, -1)), aux: [], dest: []}
   total_moves = 2 ** n - 1
   for move in range(1, total_moves + 1):
       if move % 3 == 1:
           from_rod, to_rod = (src, dest) if rods[src] and (not rods[dest] or rods[src][-1] < rods[dest][-1]) else (dest, src)
       elif move % 3 == 2:
           from_rod, to_rod = (src, aux) if rods[src] and (not rods[aux] or rods[src][-1] < rods[aux][-1]) else (aux, src)
       else:
           from_rod, to_rod = (aux, dest) if rods[aux] and (not rods[dest] or rods[aux][-1] < rods[dest][-1]) else (dest, aux)
       disk = rods[from_rod].pop()
       rods[to_rod].append(disk)
       print(f"Move disk {disk} from {from_rod} to {to_rod}")
hanoi_iterative(3)