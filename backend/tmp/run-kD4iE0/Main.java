// Java program to implement Bubble Sort
public class BubbleSort {
   // Function to perform Bubble Sort
   public static void bubbleSort(int[] arr) {
       int n = arr.length;
       for (int i = 0; i < n - 1; i++) {
           for (int j = 0; j < n - i - 1; j++) {
               // Swap if the current element is greater than the next
               if (arr[j] > arr[j + 1]) {
                   int temp = arr[j];
                   arr[j] = arr[j + 1];
                   arr[j + 1] = temp;
               }
           }
       }
   }
   // Main method to test the sorting function
   public static void main(String[] args) {
       int[] arr = {64, 34, 25, 12, 22, 11, 90};
       System.out.println("Original Array:");
       for (int num : arr) {
           System.out.print(num + " ");
       }
       System.out.println();
       bubbleSort(arr); // Call the sorting function
       System.out.println("Sorted Array:");
       for (int num : arr) {
           System.out.print(num + " ");
       }
   }
}