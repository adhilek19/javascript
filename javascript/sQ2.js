public class PermutationsBaseLevel {

    // New function to generate permutations
    public static void generatePermutations(String input) {
        int len = input.length();

        System.out.println("All permutations of " + input + " are:");

        for (int i = 0; i < len; i++) {
            for (int j = 0; j < len; j++) {
                if (j == i) continue;

                for (int k = 0; k < len; k++) {
                    if (k == i || k == j) continue;

                    char ch1 = 